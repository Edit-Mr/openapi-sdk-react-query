import { useMe } from "./hooks/useUsers";

export default function App() {
	const { data: me, isLoading } = useMe();

	if (isLoading) return <p>Loading...</p>;

	return (
		<div style={{ padding: 24 }}>
			<h1>Me</h1>
			<pre>{JSON.stringify(me, null, 2)}</pre>
		</div>
	);
}
