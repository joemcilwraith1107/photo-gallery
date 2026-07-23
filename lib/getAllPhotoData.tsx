export default async function getAllPhotoData() {
	console.log(process.env.IK_API);
	const results = await fetch(
		`${process.env.IK_API_OLD}?path=Portfolio&sort=DESC_NAME`,
		{
			headers: {
				Authorization: `${process.env.PRIVATE_HEADER_OLD}`,
			},
		},
	);

	if (!results.ok) throw new Error("Failed to fetch photo data");

	return results.json();
}
