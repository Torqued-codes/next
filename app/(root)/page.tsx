import Hello from "@/components/hello";

const Home = () => {
  return (
    <main>
      <div>Welcome to TORQ</div>     {/* can have only one page.tsx file in dashboard and root*/}
      <Hello />
    </main>
  )
}

export default Home