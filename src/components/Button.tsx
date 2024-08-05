import { ReactNode } from "react";

interface propsType {
  className?: string;
  label: string;
  children?: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export default function Button(props: propsType) {
  return (
    <button
      className={`${props.className} min-h-[48px] text-[16px] text-[#4457E3] font-semibold border bg-white border-[#4457E3] rounded-[8px] hover:text-[#fff] hover:bg-[#4457E3] transition-colors duration-300 ease-in-out`}
      onClick={props.onClick}
      type={props.type}
    >
      {props.children ? (
        props.children
      ) : (
        <div className="max-w-[512px] mx-auto flex gap-[32px]">
          <div className="flex-1">{props.label}</div>
        </div>
      )}
    </button>
  );
}
