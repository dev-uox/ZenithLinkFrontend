import { MdOutlineSpeed } from "react-icons/md";
import { FaHeadset, FaMobileAlt, FaTv } from "react-icons/fa";

export const connections = [
  {
    id: "internet",
    icon: MdOutlineSpeed,
    title: "Internet",
    text: "Keep business humming with fast, reliable Internet for your small business.",
    action: "SHOW_INTERNET_PLANS",
  },
  {
    id: "phone",
    icon: FaHeadset,
    title: "Phone",
    text: "Advanced features and unlimited local & long distance calling.",
    action: "SHOW_PHONE_PLANS",
  },
  {
    id: "mobile",
    icon: FaMobileAlt,
    title: "Mobile",
    text: "Bring your number. Nationwide 5G coverage.",
    action: "SHOW_MOBILE_PLANS",
  },
  {
    id: "tv",
    icon: FaTv,
    title: "TV",
    text: "Sports, news, and entertainment for your business.",
    action: "SHOW_TV_PLANS",
  },
];
