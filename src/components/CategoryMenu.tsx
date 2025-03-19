import React from "react";

type Props = {
  categoryMenu: CategoryMenu[];
};

function CategoryMenu({ categoryMenu }: Props) {
  return (
    <div className="overflow-y-auto w-full mt-6">
      {categoryMenu.map((category, categoryIndex) => (
        <div key={categoryIndex} className="p-2 w-full">
          <h2 className="font-bold text-base mb-4">{category.label}</h2>

          <div className="bg-white rounded-xl overflow-hidden shadow-sm w-full">
            {category.items.map((method, methodIndex) => (
              <div
                key={methodIndex}
                onClick={method.onClick}
                className={`h-[75px] border-b border-gray-100 ${
                  methodIndex === category.items.length - 1 ? "border-b-0" : ""
                }`}
              >
                <div className="p-4 flex gap-2 w-full items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-block px-1 text-blue-700 text-xs font-medium rounded-md border border-blue-700">
                        {method.mvp}
                      </span>
                      <span className="text-sm font-medium">
                        {method.label}
                      </span>
                    </div>
                    <p className="text-[10px] w-[280px] text-gray-500 truncate">
                      {method.description}
                    </p>
                  </div>
                  <button className="text-blue-600 text-sm underline">
                    ทดสอบ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default CategoryMenu;
