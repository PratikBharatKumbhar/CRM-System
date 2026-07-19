import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";



const COLORS = [
    "#0d6efd",
    "#198754",
    "#ffc107",
    "#dc3545",
];

function LeadPieChart({ dashboard }) {

    const data = [

        {
            name: "New",
            value: dashboard.newLeads,
        },

        {
            name: "Qualified",
            value: dashboard.qualifiedLeads,
        },

        {
            name: "Contacted",
            value: dashboard.contactedLeads,
        },

        {
            name: "Lost",
            value: dashboard.lostLeads,
        },

    ];

    return (

        <ResponsiveContainer
            width="100%"
            height={250}
        >

            <PieChart>

                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                    label
                >

                    {data.map((entry, index) => (

                        <Cell
                            key={index}
                            fill={
                                COLORS[
                                    index % COLORS.length
                                ]
                            }
                        />

                    ))}

                </Pie>

                <Tooltip />
                <Legend />

            </PieChart>

        </ResponsiveContainer>

    );

}

export default LeadPieChart;