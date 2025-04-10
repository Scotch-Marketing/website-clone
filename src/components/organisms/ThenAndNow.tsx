import NewWay from "~/components/molecules/thenAndNow/NewWay";
import OldWay from "~/components/molecules/thenAndNow/OldWay";

function ThenAndNow(props) {
	console.log(props);
	const { old_way, mew_way } = props;
	return (
		<div>
			<OldWay old_way={old_way} />
			<NewWay new_way={mew_way} />
		</div>
	);
}

export default ThenAndNow;
