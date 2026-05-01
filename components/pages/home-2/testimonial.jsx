import { testimonials2 } from "@/data/site";
import TestimonialCard from "../../ui/cards/testimonial-card";

export default function Testimonial() {
    return (
        <div
            className="testimonial-section-02 overlay-07 section-padding-140"
            style={{
                backgroundImage:
                    'url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80")',
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
            <div className="container">
                <div className="row gutter-y-default justify-content-center justify-content-md-start">
                    {/* testimonial card start */}
                    {testimonials2?.slice(0, 3)?.map((item, i) => (
                        <div
                            key={i}
                            className="col-lg-4 col-md-6 col-sm-10"
                            data-aos-duration={item.animation}
                            data-aos="fade-right"
                        >
                            <TestimonialCard data={item} />
                        </div>
                    ))}
                    {/* testimonial card end */}
                </div>
            </div>
        </div>
    );
}
