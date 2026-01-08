import { Bell, ChevronRight } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "info" | "warning" | "success";
  read: boolean;
}

interface NotificationListProps {
  notifications: Notification[];
  onNotificationClick?: (id: string) => void;
}

const NotificationList = ({ notifications, onNotificationClick }: NotificationListProps) => {
  const typeColors = {
    info: "bg-primary",
    warning: "bg-warning",
    success: "bg-accent",
  };

  if (notifications.length === 0) {
    return (
      <div className="text-center py-8">
        <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
        <p className="text-muted-foreground">No notifications yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          onClick={() => onNotificationClick?.(notification.id)}
          className={`p-4 rounded-xl border border-border cursor-pointer transition-all hover:bg-muted ${
            !notification.read ? "bg-primary-light/30" : "bg-card"
          }`}
        >
          <div className="flex items-start gap-3">
            <div className={`w-2 h-2 rounded-full mt-2 ${typeColors[notification.type]}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h5 className="font-semibold text-card-foreground text-sm">
                  {notification.title}
                </h5>
                <span className="text-xs text-muted-foreground ml-2 shrink-0">
                  {notification.time}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {notification.message}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotificationList;
