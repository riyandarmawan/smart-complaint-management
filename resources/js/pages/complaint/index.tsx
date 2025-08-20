import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Complaint } from "@/types";
import { Head, Link } from "@inertiajs/react";

export default function Index({ title, complaints }: { title: string, complaints: Complaint[] }) {
    return (
        <>
            <Head title={title} />

            <div className="w-full h-dvh grid place-items-center">
                <Card className="w-full">
                    <CardHeader>
                        <div>
                            <Link href={route('complaint.create')}>
                                <Button variant={"default"} className="cursor-pointer">
                                    Create Complaint
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Unit Location</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {complaints.map(complaint => (
                                    <TableRow>
                                        <TableCell>{complaint.category}</TableCell>
                                        <TableCell>{complaint.unit_location}</TableCell>
                                        <TableCell>{complaint.status}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div >
        </>
    )
}
