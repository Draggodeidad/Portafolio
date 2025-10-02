"use client";
import React from "react";

function AboutMe() {
  return (
    <div className="w-full min-h-[150px]">
      <h1 className="text-3xl font-bold mb-4">Sobre mí</h1>
      <p className="text-base leading-relaxed">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Excepturi
        corrupti architecto cumque ad? Eaque unde necessitatibus odio possimus
        porro dolor odit voluptates voluptas accusamus, numquam dicta, ducimus
        nobis aliquid nam?
      </p>
    </div>
  );
}

export default React.memo(AboutMe);
