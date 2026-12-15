import { createFileRoute } from "@tanstack/react-router";
import { EditorialPage } from "@/components/EditorialPage";
export const Route = createFileRoute("/services")({head:()=>({meta:[{title:"Services | Smart Packaging Solutions, Bengaluru"},{name:"description",content:"From specification to quotation, discuss custom corrugated packaging."}]}),component:ServicesPage});
function ServicesPage(){return <EditorialPage eyebrow="OUR APPROACH" title="From specification to shipment." description="A better carton begins with a conversation about what it must do." image="reels" sectionTitle="How we work with you." items={[
{title:"Specification review",description:"Share dimensions, product weight, stacking conditions, order quantity and destination."},
{title:"Board and box selection",description:"Discuss paper grade, flute, ply and box style against your handling, transit and presentation requirements."},
{title:"Samples and artwork",description:"Confirm sample availability, proof approval, charges and lead times before placing an order."},
{title:"Production and dispatch",description:"Agree final specifications, tolerances, quantities and dispatch arrangements in writing."},
]}/>}
