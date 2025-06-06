import { getSectionColors, getSectionPaddingClasses } from "~/components/molecules/Section";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import React from "react";

export type EmployeesProps = {
	heading?: string;
	employees?: {
		logo?: ImageProps;
	}[];
};

export default function Employees({ heading = "", employees = [] }: EmployeesProps) {
	return (
		<section className={clsx(getSectionColors("black"), getSectionPaddingClasses({ paddingTop: "extraSmall", paddingBottom: "extraSmall" }))}>
			<div className="container">
				<div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:items-start lg:gap-8">
					{heading && (
						<h2 className="text-h5 w-full shrink-0 lg:sticky lg:top-20 lg:w-1/3 lg:max-w-[23.125rem]" dangerouslySetInnerHTML={{ __html: heading }} />
					)}

					{employees.length > 0 && (
						<div className="grid flex-1 grid-cols-2 gap-3.5 sm:gap-x-5 sm:gap-y-6">
							{employees.map(({ logo }, index) => (
								<div key={`employee-${index}`} className="flex aspect-[392/244] items-center justify-center rounded-[0.625rem] bg-gray-5 sm:p-6">
									<WpImage image={logo} className="max-w-[8.875rem] max-sm:scale-[.65]" />
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</section>
	);
}
