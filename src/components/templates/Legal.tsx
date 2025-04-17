function Legal({ legal }) {
	return (
		<section>
			<div className="header-padding" />
			<div className="container">
				<div className="mdx:text-h2 text-h3" dangerouslySetInnerHTML={{ __html: legal?.title }} />
			</div>
		</section>
	);
}

export default Legal;
