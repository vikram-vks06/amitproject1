import { testimonials2 } from "@/data/site";
import Testimonial from "@/components/ui/sections/testimonial";

export default function TestimonialSection() {
    return <Testimonial data={testimonials2} dark={true} />;
}
