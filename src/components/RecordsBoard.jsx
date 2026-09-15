import { RecordRow } from "./RecordRow.jsx";

export function RecordsBoard() {
    const records = [
        {
            number: "01",
            name: "Luke Skywalker",
            resource: "People",
            endpoint: "/people/1/",
            status: "200",
        },
        {
            number: "02",
            name: "Tatooine",
            resource: "Planets",
            endpoint: "/planets/1/",
            status: "200",
        },
        {
            number: "03",
            name: "Millennium Falcon",
            resource: "Starships",
            endpoint: "/starships/10/",
            status: "200",
        },
        {
            number: "04",
            name: "A New Hope",
            resource: "Films",
            endpoint: "/films/1/",
            status: "200",
        },
    ];

    return (
        <section className="records">
            <div className="container">
                <div className="records__header">
                    <div>
                        <p className="records__eyebrow">
                            RECENT RECORDS
                        </p>

                        <h2 className="records__title">
                            Across the galaxy
                        </h2>
                    </div>

                    <span className="records__status">
                        SYSTEM ONLINE
                    </span>
                </div>

                <div className="records__table">
                    <div className="records__table-header">
                        <span>#</span>
                        <span>Name</span>
                        <span>Resource</span>
                        <span>Endpoint</span>
                        <span>Status</span>
                    </div>

                    {records.map(function (record) {
                        return (
                            <RecordRow
                                key={record.endpoint}
                                number={record.number}
                                name={record.name}
                                resource={record.resource}
                                endpoint={record.endpoint}
                                status={record.status}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}