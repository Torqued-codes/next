import Link from "next/link"

const Users = () => {

  return (
    <div>
        <h1>Dashboard Users</h1>
        <ul className="mt-10">  
        <li><Link href="/dashboard/users/90">User 90</Link></li>  {/* this is done cause if v click on user 90, it redirects to a new page containing details of it */}
        <li><Link href="/dashboard/users/91">User 91</Link></li>
        <li><Link href="/dashboard/users/92">User 92</Link></li>
        <li><Link href="/dashboard/users/93">User 93</Link></li>
        </ul>
    </div>
  )
}

export default Users
