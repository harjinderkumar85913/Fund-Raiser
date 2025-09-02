
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
export default function AdminPieChart(){

    const data = [
        { name: "Education", value: 50 },
        { name: "Health", value: 30 },
        { name: "Environment", value: 20 },
        {name:"Startup", value:10}
    ];
    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "goldenrod"];
    return(

        <div className="card p-3">
            <h5>Donation Distribution</h5>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie 
                    data={data}
                    cx= "50%"
                    cy = "50%"
                    outerRadius={100}
                    fill = "#8884d8"
                    dataKey= "value"
                    >
                        {data.map((entry,index)=>(
                            <Cell key={`cell-${index}`} fill = {COLORS[index % COLORS.length]} />
                        ))}

                    </Pie>
                    <Tooltip></Tooltip>
                    <Legend></Legend>
                </PieChart>
            </ResponsiveContainer>
        </div>
        
    )
}