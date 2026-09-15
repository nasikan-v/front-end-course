import { ResourceCard } from "./ResourceCard.jsx";

export function ResourceGrid() {
    const resources = [
        {
            number: "01",
            title: "People",
            count: "82 records",
            fields: "name, height, mass, birth year",
        },
        {
            number: "02",
            title: "Planets",
            count: "60 records",
            fields: "climate, terrain, population",
        },
        {
            number: "03",
            title: "Starships",
            count: "36 records",
            fields: "model, manufacturer, starship class",
        },
        {
            number: "04",
            title: "Vehicles",
            count: "39 records",
            fields: "model, vehicle class, crew",
        },
        {
            number: "05",
            title: "Species",
            count: "37 records",
            fields: "classification, language, lifespan",
        },
        {
            number: "06",
            title: "Films",
            count: "6 records",
            fields: "title, episode, release date",
        },
    ];

    return (
        <section className="resources">
            <div className="container">
                <div className="resources__header">
                    <p>AVAILABLE RESOURCES</p>
                    <span>06 ENDPOINTS</span>
                </div>

                <div className="row g-0 resources__grid">
                    {resources.map(function (resource) {
                        return (
                            <div
                                className="col-12 col-md-6 col-lg-4"
                                key={resource.number}
                            >
                                <ResourceCard
                                    number={resource.number}
                                    title={resource.title}
                                    count={resource.count}
                                    fields={resource.fields}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}