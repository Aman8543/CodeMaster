import { Route,Routes,Navigate } from "react-router"
import {useSelector,useDispatch} from "react-redux"
import { useEffect } from "react"
import { checkAuth } from "./authslice"
import { AdminPanel } from "./pages/problemcontr"
import ProblemsPage from "./pages/problems"
import ContestPage from "./pages/contest"
import ExplorePage from "./pages/explore"
import MainLayout from "./components/MainLayout"
import CodeEditorPage from "./pages/CodeEditorPage"
import Homepage from "./pages/home"
import ProfilePage from "./pages/profilepage"
import ContestRoom from "./pages/contestRoom"
import LeaderboardPage from "./pages/leaderboard"


function App() {
    const {isAuthenticated,loading,user} = useSelector((state)=> state.auth)
    const dispatch = useDispatch();
    
    console.log(isAuthenticated,user);
    useEffect(()=>{
      dispatch(checkAuth());
    }, [dispatch])

    if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <span className="loading loading-spinner loading-lg"></span>
    </div>;
    }


    return (
      <div className=" flex min-h-screen justify-center items-center ">
      <Routes>

         
  <Route path="/" element={ <MainLayout />}>
    {/* Default page when user visits "/" */}
    <Route index element={<Homepage />} />

    {/* Other routes */}
    <Route path="problems" element={<ProblemsPage />} />
    <Route path="contest" element={<ContestPage />} />
    <Route path="contest/:id" element={<ContestRoom></ContestRoom>}></Route>
    <Route path="leaderboard" element={<LeaderboardPage />} />
    <Route path="explore" element={<ExplorePage />} />
    <Route path="user/:userId/profile" element={<ProfilePage></ProfilePage>}></Route>
    
    {/* Catch-all */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route>
        {/* <Route path="/home" element={isAuthenticated?<MainLayout></MainLayout>:<Navigate to="/signup"/> }></Route> */}
        {/* <Route path="/signup" element={isAuthenticated?<Navigate to ="/home/problems" />:<LandingPage></LandingPage>}></Route>
        <Route path="/signin" element={isAuthenticated?<Navigate to="/home/problems"></Navigate>:<LandingPage></LandingPage>}></Route> */}
        <Route path="/admin" element={user ? (user.role === "admin" ? (<AdminPanel />) : ( <Navigate to="/" replace /> )) : <Navigate to='/'></Navigate> }/>
        <Route path="/codeeditor/:id" element={<CodeEditorPage></CodeEditorPage>} ></Route>
        <Route path="/contest/:contestId/problem/:id" element={<CodeEditorPage />} />
        {/* <Route path="/video/upload/:problemId" element={<VideoUpload></VideoUpload>} ></Route> */}
      </Routes> 
      </div>
    )
}

export default App        
