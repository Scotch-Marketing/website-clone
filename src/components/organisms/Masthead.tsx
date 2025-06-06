import dynamic from "next/dynamic";
import React from "react";

const POSMasthead = dynamic(() => import("~/components/organisms/mastheads/POSMasthead"));
const ScrollVisualMasthead = dynamic(() => import("~/components/organisms/mastheads/ScrollVisualMasthead"));

export default function Masthead({ masthead }) {
	return (
		<>
			{masthead.map((layout, i) => {
				const layoutName = layout.acf_fc_layout;

				return (
					<React.Fragment key={layoutName + i}>
						{layoutName === "pos_masthead" && <POSMasthead {...layout} />}
						{layoutName === "scroll_visual_masthead" && <ScrollVisualMasthead {...layout} />}
					</React.Fragment>
				);
			})}
		</>
	);
}
