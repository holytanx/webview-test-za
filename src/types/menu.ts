type MVP = "MVP 1" | "MVP 2.2" | "MVP 2.3" | "MVP 3" | "MVP 3.1";

type CategoryItem = {
  label: string;
  description: string;
  mvp: MVP;
  onClick: () => void;
};

type CategoryMenu = {
  label: string;
  items: CategoryItem[];
};

type AppMenu = {
  label: string;
  onClick: () => void;
};
