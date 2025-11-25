import { format, formatDistanceToNow } from 'date-fns';

export const formatters = {
  // Format number into currency
  currency: (amount) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount),

  // Format plain number with commas
  number: (num) => new Intl.NumberFormat("en-US").format(num),

  // Convert decimal to % (0.15 => 15.0%)
  percentage: (num, decimals = 1) => `${(num * 100).toFixed(decimals)}%`,

  // Format date
  date: (date) => format(new Date(date), "MMM dd, yyyy"),

  // Format datetime
  dateTime: (date) => format(new Date(date), "MMM dd, yyyy HH:mm"),

  // Human-readable relative date
  relativeDate: (date) =>
    formatDistanceToNow(new Date(date), { addSuffix: true }),

  // Truncate text
  truncate: (text, length = 50) =>
    text.length > length ? text.slice(0, length) + "..." : text,

  // Capitalize first letter
  capitalize: (text = "") =>
    text.charAt(0).toUpperCase() + text.slice(1),

  // Convert text into clean slug
  slug: (text = "") =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, ""),

  // Clean and normalize phone number
  phone: (phone = "") => {
    const cleaned = phone.replace(/\D/g, "");
    return `+${cleaned}`;
  },
};
