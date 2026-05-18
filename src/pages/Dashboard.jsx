import GroupCard from '../components/GroupCard'
import ExpenseForm from '../components/ExpenseForm'

function Dashboard() {
  return (
    <div className="p-10">
      <GroupCard
        title="CSK Team"
        icon="🏏"
        summary="Ticket Fees"
      />
      <div className="mt-10">
        <ExpenseForm />
      </div>
    </div>
  )
}

export default Dashboard
