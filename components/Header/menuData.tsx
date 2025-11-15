import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "About Us",
    path: "/about",
    newTab: false,
  },
  {
    id: 2,
    title: "How It Works",
    path: "/howitworks",
    newTab: false,
  },
  {
    id: 3,
    title: "Indicative Returns",
    path: "/indicative",
    newTab: false,
  },
  {
    id: 4,
    title: "Education",
    newTab: false,
    submenu: [
      {
        id: 41,
        title: "Learn about Blockchain",
        path: "/learn-about-blockchain",
        newTab: false,
      },
      {
        id: 42,
        title: "Learn about Bitcoin Mining",
        path: "/learn-about-bitcoin-mining",
        newTab: false,
      },
      {
        id: 43,
        title: "Client Service",
        path: "/client-service",
        newTab: false,
      },
    ],
  },
  {
    id: 5,
    title: "Get Started",
    newTab: false,
    submenu: [
      {
        id: 51,
        title: "Client Login",
        path: "https://suncore-clients-dashboard.137.184.245.45.nip.io",
        newTab: true,
      },
      {
        id: 52,
        title: "Begin",
        path: "/purchases",
        newTab: false,
      },
    ],
  },
];
export default menuData;
