import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/EditorialPage";
export const Route = createFileRoute("/about")({head:()=>({meta:[{title:"About | Smart Packaging Solutions, Bengaluru"},{name:"description",content:"Packaging starts with the product. Discuss custom corrugated packaging specifications with Smart Packaging Solutions."}]}),component:AboutPage});
function AboutPage(){return <EditorialPage eyebrow="SMART PACKAGING SOLUTIONS · BENGALURU" title="Packaging with purpose." description="We believe packaging starts with the product, not a standard box." image="flute" sectionTitle="What matters to us." items={[
{title:"Your product comes first.",description:"Dimensions, weight and handling are the starting points for a practical packaging specification."},
{title:"Material decisions matter.",description:"The right carton depends on what it carries, how it is stacked and how it travels."},
{title:"Clear quality expectations.",description:"Discuss strength, dimensions, print and acceptance criteria during quotation."},
{title:"Local conversations.",description:"Smart Packaging Solutions is based in Bengaluru. Contact the team to arrange a discussion or factory visit."},
]}/>}
