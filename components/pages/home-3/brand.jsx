import { brands2 } from "@/data/site";

export default function Brand() {
    return (
        <div className="brand-section padding-bottom-140 ">
            <div className="container">
                <div className="row">
                    <div className="col-12 overflow-hidden">
                        <div className="brand-wrapper padding-top-60">
                            {brands2.map((item, i) => (
                                <div key={i} className="icon-single">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        height={80}
                                        width={80}
                                        src={item.img}
                                        alt={item.name}
                                        style={{ objectFit: "contain" }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
