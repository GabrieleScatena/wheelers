import type { ReactNode } from "react";
import type { Annotation } from "../../../interfaces/annotation";

interface ComponentModel {
  ann: Annotation;
  children: ReactNode
  mouseLeaveAnnotation: () => void;
  mouseEnterAnnotation: (id: string) => void;
}

const Group = ({
  ann,
  children,
  mouseEnterAnnotation,
  mouseLeaveAnnotation,
}: ComponentModel) => {
  
  return (
    <>
      <g
        key={ann.id}
        onMouseEnter={() => mouseEnterAnnotation(ann.id)}
        onMouseLeave={mouseLeaveAnnotation}
      >
        {children}
      </g>
    </>
  );
};

export default Group;
