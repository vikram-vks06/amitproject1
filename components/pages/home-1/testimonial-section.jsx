import { testimonials } from "@/data/site";
import Testimonial from "@/components/ui/sections/testimonial";

export default function TestimonialSection() {
    return <Testimonial data={testimonials} dark={true} />;
}
