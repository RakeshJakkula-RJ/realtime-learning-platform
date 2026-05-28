const NotificationPopup = ({
  notifications,
}) => {
  return (
    <div>
      {notifications
        .slice(0, 5)
        .map((notification, index) => (
          <div
            key={index}
            className="notification"
          >
            {notification.message}
          </div>
        ))}
    </div>
  );
};

export default NotificationPopup;