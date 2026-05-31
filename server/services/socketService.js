const socketIO = require('socket.io');

let io = null;

const initSocket = (server) => {
  io = socketIO(server, {
    cors: {
      origin: '*', // Allow connections from Vite dev server and Vercel deployments
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket) => {
    console.log(`Socket Connected: ${socket.id}`);

    // Join personal room based on user ID for direct alerts/orders
    socket.on('join_user', (userId) => {
      if (userId) {
        socket.join(userId.toString());
        console.log(`User ${userId} joined their personal socket room`);
      }
    });

    // Join specific order room for tracking
    socket.on('join_order', (orderId) => {
      if (orderId) {
        socket.join(`order_${orderId}`);
        console.log(`Socket ${socket.id} joined tracking room order_${orderId}`);
      }
    });

    // Handle delivery partner sending active movement updates
    socket.on('driver_location_update', async ({ orderId, lat, lng }) => {
      console.log(`Driver updated coordinates for Order ${orderId}: [lat: ${lat}, lng: ${lng}]`);
      
      // Update coordinates in the DB (non-blocking)
      try {
        const Order = require('../models/Order');
        const order = await Order.findById(orderId);
        if (order && order.deliveryPartnerId) {
          const DeliveryPartner = require('../models/DeliveryPartner');
          await DeliveryPartner.findOneAndUpdate(
            { userId: order.deliveryPartnerId },
            {
              'currentLocation.coordinates': [parseFloat(lng), parseFloat(lat)],
              status: 'active'
            }
          );
        }
      } catch (err) {
        console.error('Error updating driver coords in DB via socket:', err.message);
      }

      // Broadcast coordinate updates to all clients in the order room (customer tracking screen)
      socket.to(`order_${orderId}`).emit('driver_location_changed', { orderId, lat, lng });
    });

    // Join admin room
    socket.on('join_admin', () => {
      socket.join('admin_room');
      console.log(`Socket joined admin dashboard room`);
    });

    socket.on('disconnect', () => {
      console.log(`Socket Disconnected: ${socket.id}`);
    });
  });

  return io;
};

const getIO = () => {
  return io;
};

module.exports = {
  initSocket,
  getIO
};
