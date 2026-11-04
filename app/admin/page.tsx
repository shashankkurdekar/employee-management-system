import DashboardComponent from "./DashboardComponent";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Admin Dashboard",
};
const Dashboard = () => {
  return (
    <DashboardComponent />
  )
}

export default Dashboard