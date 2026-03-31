import { Notification } from "components/types/notification";

export const getNotifications = async (): Promise<Notification[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "1",
          message: "Your issue has been resolved",
          read: false,
          createdAt: new Date().toLocaleString(),
        },
      ]);
    }, 500);
  });
};
