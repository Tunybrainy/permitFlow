
import {
  Bell,
  CheckCircle,
  CreditCard,
  Flag,
  Inbox,
  Settings,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { CheckCheck } from "lucide-react"; 
import Heading from "@/components/ui/Heading";
import { useMemo, useState } from "react";

type NotificationCategory =
  | "System Alerts"
  | "Permit Updates"
  | "Payment Confirmations"
  | "Client Activities";

type NotificationStatus = "all" | "unread" | "flagged";

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  category: NotificationCategory;
  unread: boolean;
  flagged: boolean;
  icon: LucideIcon;
  iconColor: string;
  iconBackground: string;
};

type CategoryOption = {
  name: NotificationCategory;
  color: string;
};

type FilterButtonProps = {
  label: string;
  icon: LucideIcon;
  count?: number;
  active: boolean;
  onClick: () => void;
};

type NotificationItemProps = {
  notification: Notification;
};

const notifications: Notification[] = [
  {
    id: 1,
    title: "Scheduled System Maintenance",
    message:
      "The platform will be undergoing scheduled maintenance this Sunday from 02:00 to 04:00 AM UTC.",
    time: "2m ago",
    category: "System Alerts",
    unread: true,
    flagged: false,
    icon: Settings,
    iconColor: "text-red-500",
    iconBackground: "bg-red-500/10",
  },
  {
    id: 2,
    title: "Permit #PMT-2024-8842 Approved",
    message:
      "Commercial expansion request for Sector 7G has been approved by Officer Sarah Miller.",
    time: "1h ago",
    category: "Permit Updates",
    unread: true,
    flagged: false,
    icon: CheckCircle,
    iconColor: "text-emerald-500",
    iconBackground: "bg-emerald-500/10",
  },
  {
    id: 3,
    title: "Payment Received: $12,450.00",
    message:
      "Invoice #INV-8921 for Nexus Holdings has been successfully processed.",
    time: "3h ago",
    category: "Payment Confirmations",
    unread: false,
    flagged: false,
    icon: CreditCard,
    iconColor: "text-indigo-500",
    iconBackground: "bg-indigo-500/10",
  },
  {
    id: 4,
    title: "New Client Registration",
    message:
      "Apex Construction Group has completed their enterprise tier registration.",
    time: "5h ago",
    category: "Client Activities",
    unread: false,
    flagged: false,
    icon: UserPlus,
    iconColor: "text-primary",
    iconBackground: "bg-primary-fixed",
  },
];

const categories: CategoryOption[] = [
  {
    name: "System Alerts",
    color: "bg-red-500",
  },
  {
    name: "Permit Updates",
    color: "bg-indigo-500",
  },
  {
    name: "Payment Confirmations",
    color: "bg-emerald-500",
  },
  {
    name: "Client Activities",
    color: "bg-amber-500",
  },
];

function FilterButton({
  label,
  icon: Icon,
  count,
  active,
  onClick,
}: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={[
        "flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2.5",
        "text-sm transition-colors",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2",
        active
          ? "bg-white font-semibold text-indigo-700 shadow-sm ring-1 ring-slate-200"
          : "font-medium text-on-surface-variant hover:bg-white/50",
      ].join(" ")}
    >
      <span className="flex items-center gap-3">
        <Icon
          size={18}
          aria-hidden="true"
        />

        <span>{label}</span>
      </span>

      {count !== undefined && (
        <span
          aria-label={`${count} ${label.toLowerCase()} notifications`}
          className="rounded-full bg-surface-container px-2 py-0.5 text-xs"
        >
          {count}
        </span>
      )}
    </button>
  );
}

function NotificationItem({
  notification,
}: NotificationItemProps) {
  const Icon = notification.icon;

  return (
    <li>
      <article
        className={[
          "flex items-start gap-3 rounded-xl",
          "bg-surface-container-low p-4 sm:gap-5 sm:p-5",
          "ring-1 ring-transparent transition-colors",
          "hover:ring-outline-variant/30",
          notification.unread
            ? "bg-surface-container-low"
            : "",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            notification.iconBackground,
          ].join(" ")}
        >
          <Icon
            size={20}
            className={notification.iconColor}
          />
        </span>

        <div className="min-w-0 flex-1">
          <header className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="truncate text-sm font-bold text-on-surface">
              {notification.title}
            </h3>

            <time className="shrink-0 text-xs text-on-surface-variant/60">
              {notification.time}
            </time>
          </header>

          <p className="line-clamp-2 text-sm text-on-surface-variant">
            {notification.message}
          </p>
        </div>

        {notification.unread && (
          <span
            aria-hidden="true"
            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
          />
        )}

        {notification.unread && (
          <span className="sr-only">
            Unread notification
          </span>
        )}
      </article>
    </li>
  );
}

export default function NotificationPage() {
  const [status, setStatus] =
    useState<NotificationStatus>("all");

  const [selectedCategory, setSelectedCategory] =
    useState<NotificationCategory | null>(null);

  const unreadCount = useMemo(
    () =>
      notifications.filter(
        (notification) => notification.unread,
      ).length,
    [],
  );

  const flaggedCount = useMemo(
    () =>
      notifications.filter(
        (notification) => notification.flagged,
      ).length,
    [],
  );

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesStatus =
        status === "all" ||
        (status === "unread" && notification.unread) ||
        (status === "flagged" && notification.flagged);

      const matchesCategory =
        selectedCategory === null ||
        notification.category === selectedCategory;

      return matchesStatus && matchesCategory;
    });
  }, [status, selectedCategory]);

  const clearFilters = () => {
    setStatus("all");
    setSelectedCategory(null);
  };

  const selectStatus = (
    nextStatus: NotificationStatus,
  ) => {
    setStatus(nextStatus);
  };

  const selectCategory = (
    category: NotificationCategory,
  ) => {
    setSelectedCategory(category);
  };

  return (
    <main className="w-full">
      <Heading
      
                      title="Notification"
                      description="Manage your architectural and system-wide alerts across all active projects."
                  >
                     
                      <button className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-container transition-all">
                      <CheckCheck size={18}/>
                         Mark all as read
                        </button>
      
                  </Heading> 

      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        <aside
          aria-label="Notification filters"
          className="w-full shrink-0 lg:w-64"
        >
          <div className="flex flex-col gap-6">
            <section
              aria-labelledby="notification-status-heading"
              className="rounded-xl bg-surface-container-low p-4"
            >
              <h2
                id="notification-status-heading"
                className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60"
              >
                Status
              </h2>

              <div className="space-y-1">
                <FilterButton
                  label="All"
                  icon={Inbox}
                  count={notifications.length}
                  active={
                    status === "all" &&
                    selectedCategory === null
                  }
                  onClick={clearFilters}
                />

                <FilterButton
                  label="Unread"
                  icon={Bell}
                  count={unreadCount}
                  active={status === "unread"}
                  onClick={() =>
                    selectStatus("unread")
                  }
                />

                <FilterButton
                  label="Flagged"
                  icon={Flag}
                  count={flaggedCount}
                  active={status === "flagged"}
                  onClick={() =>
                    selectStatus("flagged")
                  }
                />
              </div>
            </section>

            <section
              aria-labelledby="notification-category-heading"
              className="rounded-xl bg-surface-container-low p-4"
            >
              <h2
                id="notification-category-heading"
                className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60"
              >
                Categories
              </h2>

              <div className="space-y-1">
                {categories.map((category) => {
                  const isActive =
                    selectedCategory === category.name;

                  return (
                    <button
                      key={category.name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        selectCategory(category.name)
                      }
                      className={[
                        "flex min-h-11 w-full items-center gap-3",
                        "rounded-lg px-3 py-2.5 text-left",
                        "text-sm font-medium transition-colors",
                        "focus-visible:outline-none focus-visible:ring-2",
                        "focus-visible:ring-primary focus-visible:ring-offset-2",
                        isActive
                          ? "bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200"
                          : "text-on-surface-variant hover:bg-white/50",
                      ].join(" ")}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full ${category.color}`}
                      />

                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </aside>

        <section
          aria-labelledby="today-heading"
          className="min-w-0 flex-1 pb-20"
        >
          <header className="flex items-center gap-4 py-2">
            <h2
              id="today-heading"
              className="shrink-0 text-xs font-bold uppercase tracking-widest text-on-surface-variant/40"
            >
              Today
            </h2>

            <span
              aria-hidden="true"
              className="h-px flex-1 bg-outline-variant/30"
            />
          </header>

          <p
            role="status"
            aria-live="polite"
            className="sr-only"
          >
            Showing {filteredNotifications.length}{" "}
            {filteredNotifications.length === 1
              ? "notification"
              : "notifications"}
          </p>

          {filteredNotifications.length > 0 ? (
            <ul className="mt-4 space-y-4">
              {filteredNotifications.map(
                (notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                  />
                ),
              )}
            </ul>
          ) : (
            <div
              role="status"
              className="mt-4 rounded-xl bg-surface-container-low px-6 py-12 text-center"
            >
              <Bell
                size={32}
                className="mx-auto mb-3 text-on-surface-variant/40"
                aria-hidden="true"
              />

              <h3 className="text-sm font-semibold text-on-surface">
                No notifications found
              </h3>

              <p className="mt-1 text-xs text-on-surface-variant">
                Try selecting a different filter.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
