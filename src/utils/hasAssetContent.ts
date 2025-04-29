export default function hasAssetContent(asset: any): boolean {
	return asset && Object.keys(asset).some((key) => key !== "type");
}
