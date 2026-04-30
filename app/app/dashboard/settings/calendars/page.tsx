'use client'

import { useState, useMemo, useEffect, useActionState } from "react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCalendars } from "../../contexts/calendars-context";
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Calendar } from "@/types";
import { AlertCircle, ArrowUpDown, Loader2, MoreHorizontal } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useFormStatus } from "react-dom";
import { deleteCalendar, postNewCalendar } from "@/app/lib/actions";
import { useIsDemo } from "../../contexts/demo-context";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const handleDeleteCalendar = async (calendar: Calendar) => {
    await deleteCalendar(calendar.id, calendar.students)
    window.location.reload()
}

function ActionsCell({ calendar }: { calendar: Calendar }) {
    const isDemo = useIsDemo();

    return (
        <AlertDialog>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0" disabled={isDemo} title={isDemo ? "Indisponible en mode démo" : undefined}>
                        <span className="sr-only">Ouvrir le menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>
                        <AlertDialogTrigger>
                            Supprimer le calendrier
                        </AlertDialogTrigger>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Es-tu sûr de supprimer le calendrier ?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Tu es sur le point de supprimer le calendrier <span className="font-semibold">{calendar.name}</span>. Cette action est irréversible.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                    <Button variant='destructive' onClick={() => handleDeleteCalendar(calendar)}>
                        <AlertDialogAction asChild>
                        </AlertDialogAction>
                        Supprimer
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

const columns: ColumnDef<Calendar>[] = [
    {
        accessorKey: "name",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Nom
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => <div className="capitalize">{row.getValue("name")}</div>,
    },
    {
        accessorKey: "url",
        header: "URL",
        cell: ({ row }) => <div className="lowercase">{row.getValue("url")}</div>,
    },
    {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => <ActionsCell calendar={row.original} />,
    },
]

function SubmitButton() {
    const { pending } = useFormStatus();
    const isDemo = useIsDemo();

    return (
        <>
            {pending ? (
                <Button disabled>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Une seconde...
                </Button>
            ) : (
                <Button type="submit" disabled={isDemo} title={isDemo ? "Indisponible en mode démo" : undefined}>
                    Ajouter
                </Button>
            )}
        </>
    );
}

export default function CalendarsSettings() {
    const { calendars } = useCalendars();
    const isDemo = useIsDemo();
    const filteredCalendars = useMemo(() => calendars.filter(calendar => !calendar.apprentice), [calendars]);

    const [result, dispatchNewCalendar] = useActionState(postNewCalendar, undefined);

    useEffect(() => {
        if (result?.success) {
            window.location.reload();
        }
    }, [result]);

    const [sorting, setSorting] = useState<SortingState>([])
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = useState({})
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 5,
    });

    const table = useReactTable({
        data: filteredCalendars,
        columns,
        enableRowSelection: true,
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onPaginationChange: setPagination,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            pagination,
        },
    })

    return (
        <Card className="max-w-[calc(100vw-2rem)]">
            <CardHeader>
                <CardTitle>Paramètres des calendriers</CardTitle>
                <CardDescription>
                    Gère les calendriers qui te sont associés
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center py-4">
                    <Input
                        placeholder="Filtrer par nom..."
                        value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                        onChange={(event) =>
                            table.getColumn("name")?.setFilterValue(event.target.value)
                        }
                        className="max-w-sm"
                    />
                </div>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    ))}
                                </TableRow>
                            ))}
                        </TableHeader>
                        <TableBody>
                            {table.getRowModel().rows?.length ? (
                                table.getRowModel().rows.map((row) => (
                                    <TableRow
                                        key={row.id}
                                        data-state={row.getIsSelected() && "selected"}
                                    >
                                        {row.getVisibleCells().map((cell) => (
                                            <TableCell key={cell.id}>
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={columns.length}
                                        className="h-24 text-center"
                                    >
                                        Aucun résultat.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
                <div className="flex items-center justify-end space-x-2 py-4">
                    <div className="flex-1 text-sm text-muted-foreground">
                        {table.getFilteredSelectedRowModel().rows.length} sur{" "}
                        {table.getFilteredRowModel().rows.length} ligne(s) sélectionnée(s).
                    </div>
                    <div className="space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            Précédent
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Suivant
                        </Button>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button disabled={isDemo} title={isDemo ? "Indisponible en mode démo" : undefined}>Ajoute un calendrier</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-[90vw] rounded sm:max-w-[425px]">
                        <form action={dispatchNewCalendar}>
                            <DialogHeader>
                                <DialogTitle>Ajoute un calendrier</DialogTitle>
                                <DialogDescription>
                                    Ajoute un calendrier à ton compte
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="flex flex-col items-start gap-2">
                                    <Label htmlFor="name" className="text-right">
                                        Nom
                                    </Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="Mon calendrier"
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col items-start gap-2">
                                    <Label htmlFor="url" className="text-right">
                                        URL
                                    </Label>
                                    <Input
                                        id="url"
                                        name="url"
                                        placeholder="http://example.com/calendar.ics"
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <div className="flex flex-col gap-4 items-start">
                                    <SubmitButton />
                                    {result && result.message &&
                                        <Alert variant={result.success ? "default" : "destructive"}>
                                            <AlertCircle className="h-4 w-4" />
                                            <AlertTitle>{result.success ? "Succès" : "Erreur"}</AlertTitle>
                                            <AlertDescription>{result.message}</AlertDescription>
                                        </Alert>
                                    }
                                    <p className="text-sm text-muted-foreground">
                                        L&apos;URL d&apos;un calendrier peut contenir le nombre de semaines que tu souhaites récupérer (ex: http://example.com/calendar.ics?nbWeeks=4), à toi de voir combien de semaines en avance tu souhaites voir sur Aroma !
                                    </p>
                                </div>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </CardFooter>
        </Card>
    );
}