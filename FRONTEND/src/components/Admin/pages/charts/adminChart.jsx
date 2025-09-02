import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from "recharts";

export default function AdminChart(){
    const data = [
        {name:"jan",donations:"4000"},
        { name: "feb", donations: "3000" },
        { name: "mar", donations: "5000" },
        { name: "april", donations: "7000" },
        { name: "may", donations: "6000" },
        { name: "June", donations: "8000" },
    ]
    return(
        <div className="card p-3">
            <h5>Monthly Donations</h5>
            <ResponsiveContainer width={"100%"} height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray= "3 3"></CartesianGrid>
                    <XAxis dataKey="name" />
                    <YAxis  ></YAxis>
                    <Tooltip></Tooltip>
                    <Bar dataKey="donations" fill="#8884d8"></Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}