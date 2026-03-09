const UserDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;   /* page params which r avai in next js*/
  return (
    <div>
      <h1>Showing details for user #{id}</h1>
    </div>
  )
}

export default UserDetails
