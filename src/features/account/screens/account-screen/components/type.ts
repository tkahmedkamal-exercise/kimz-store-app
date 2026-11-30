import { RowNavProps } from "@/components/ui/navigations/row-nav/types";

export type PageNavigationSection = {
  title: string;
  rows: RowNavProps[];
};

export type PageNavigationList = PageNavigationSection[];
