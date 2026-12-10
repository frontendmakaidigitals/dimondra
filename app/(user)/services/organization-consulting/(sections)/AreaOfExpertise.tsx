import React, { type ComponentType } from "react";
import AreaOfExpertiseClient from "./AreaOfExpertiseClient";

type ExpertiseItem = {
  icon: ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  desc: string;
};

interface AreaOfExpertiseProps {
  title: string;
  desc: string;
  data: ExpertiseItem[];
}

// Server wrapper: icon components can't cross into a client component,
// so render them to elements here and pass those down instead.
const AreaOfExpertise = ({ title, desc, data }: AreaOfExpertiseProps) => (
  <AreaOfExpertiseClient
    title={title}
    desc={desc}
    data={data.map(({ icon: Icon, title, desc }) => ({
      title,
      desc,
      icon: <Icon className="w-10 h-10 text-dimondra-black" />,
    }))}
  />
);

export default AreaOfExpertise;
