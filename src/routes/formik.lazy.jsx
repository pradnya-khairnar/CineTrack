import { createLazyFileRoute } from '@tanstack/react-router'
import { ProjectForm } from '../components/ProjectForm'

export const Route = createLazyFileRoute('/formik')({
  component: RouteComponent,
  beforeLoad: async () => {
    // Simulate a delay for lazy loading
    await new Promise((resolve) => setTimeout(resolve, 1000));
  },
})

function RouteComponent() {
  return  <ProjectForm></ProjectForm>
}
