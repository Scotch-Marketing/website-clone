import CategoryList from "~/components/molecules/resources/CategoryList";
import PaginationType from "~/components/molecules/resources/PaginationType";
import ResourceList from "~/components/organisms/ResourceList";
import SearchResources from "~/components/molecules/resources/SearchResources";

function ResourcesIndex({ resources }) {
	return (
		<section className="py-12 md:py-[72px]">
			<div className="header-padding" />
			<div className="container space-y-24">
				<div className="flex gap-x-10 max-mdx:flex-col">
					<div className="w-full shrink-0 mdx:max-w-[220px] xl:max-w-[270px]">
						<CategoryList />
						<SearchResources />
					</div>

					<div className="flex-1 space-y-10">
						<ResourceList />
						<PaginationType />
					</div>
				</div>
			</div>
		</section>
	);
}

export default ResourcesIndex;
