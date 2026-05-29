import { useParams } from 'react-router-dom'

function TeamMemberPage() {
  const { name } = useParams()

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
      <p className="mt-3 text-gray-600">Team member profile page.</p>
    </div>
  )
}

export default TeamMemberPage
