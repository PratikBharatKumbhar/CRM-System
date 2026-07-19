import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";



const COLORS = [
    "#198754",
    "#ffc107",
];

function TaskPieChart({ dashboard }) {

   const data = [

    {
        name: "Completed",
        value: dashboard.completedTasks,
    },

    {
        name: "Pending",
        value: dashboard.pendingTasks,
    }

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

export default TaskPieChart;