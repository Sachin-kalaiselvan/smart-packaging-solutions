import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/EditorialPage";
export const Route = createFileRoute("/products")({head:()=>({meta:[{title:"Corrugated Boxes and Packaging | Smart Packaging Solutions"},{name:"description",content:"Discuss single-wall, double-wall, heavy-duty and custom printed corrugated packaging in Bengaluru."}]}),component:ProductsPage});
function ProductsPage(){return <EditorialPage eyebrow="PACKAGING SOLUTIONS" title="Built around your product." description="From transport cartons to custom formats, find the right structure for the way your product is handled, stored and shipped." image="product" sectionTitle="Explore the range." items={[
{title:"3-ply corrugated cartons",description:"Single-wall construction, with two liners and one fluted medium. Specify internal dimensions, paper grade, flute and required strength."},
{title:"5-ply corrugated cartons",description:"Double-wall board for applications requiring more stiffness. Confirm product weight, stacking and transit conditions."},
{title:"7-ply and heavy-duty packaging",description:"Discuss triple-wall board or other heavy-duty solutions. Manufacturing feasibility is confirmed with your specification."},
{title:"Printed and die-cut packaging",description:"Custom artwork, print requirements, mailers and inserts. Proofs and availability are agreed before production."},
{title:"Other formats",description:"Share a sample or specification for mono cartons or another packaging format; availability is confirmed individually."},
]}/>}
