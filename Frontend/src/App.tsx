import {Route, Routes, Navigate} from 'react-router-dom'
import { Login } from './pages/login'
import { Signup } from './pages/signup'
import { CustomerPage } from './pages/customer/customerPage'
import { AdminPage } from './pages/admin/adminPage'
import { AgentPage } from './pages/agent/agentPage'

function App() {
    
    return (
        <div>
            <div>
                <Routes>
                    <Route 
                        path='/'
                        element={<Navigate to="/Login"/>}
                    />

                    <Route
                        path="/login"
                        element={<Login/>}
                    />

                    <Route
                        path="/signup"
                        element={<Signup/>}
                    />

                    <Route
                        path="/customer"
                        element={<CustomerPage/>}
                    />

                    <Route
                        path="/admin"
                        element={<AdminPage/>}
                    />

                    <Route
                        path="/agent"
                        element={<AgentPage/>}
                    />
                </Routes>
            </div>
        </div>
    )
}

export default App