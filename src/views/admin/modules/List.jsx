"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import {
    Row, Col, Card, Form, Button, Table,
    OverlayTrigger, Tooltip
} from "react-bootstrap";

import LayoutWrapper from "../components/LayoutWrapper";
import Pagination from "../../../components/Pagination";
import { SkeletonLayout, SkeletonTable } from "../../../components/skeleton";

// Services
import moduleService from "../../../services/moduleService";

// Hooks
import usePagination from "../../../hooks/usePagination";
import useQueryParams from "../../../hooks/useQueryParams";
import useSearchTable from "../../../hooks/useSearchTable";
import useSortableTable from "../../../hooks/useSortableTable";
import useAccess from "../../../hooks/useAccess";

const ModuleList = () => {

    const { uuid: parentId } = useParams(); // parent module id for sub-modules
    const router = useRouter();
    const [searchParams, setSearchParams] = useQueryParams();

    /* ----------------- Local State ----------------- */
    const [loading, setLoading] = useState(false);
    const [modules, setModules] = useState([]);
    const [pagination, setPagination] = useState({
        perPage: 10,
        currentPage: 1,
        totalPages: 0,
    });
    const activeFetchRef = useRef(null);
    const isMountedRef = useRef(true);
    const hasMountedSyncRef = useRef(false);

    useEffect(() => {
        isMountedRef.current = true;
        return () => {
            isMountedRef.current = false;
            activeFetchRef.current?.abort();
        };
    }, []);

    /* ----------------- URL Defaults ----------------- */
    const initialPage = Number(searchParams.get("page")) || 1;
    const initialSearch = searchParams.get("search") || "";
    const initialSortedField = searchParams.get("sortedField") || "id";
    const initialSortedBy = searchParams.get("sortedBy") || "desc";

    /* ----------------- Hooks ----------------- */
    const { page, setPage, handlePageClick } = usePagination(initialPage);
    const { search, setSearch, debouncedSearch } = useSearchTable(800, initialSearch);
    const { sortedField, sortedBy, handleSortByColumn, renderSortingIcon } =
        useSortableTable(initialSortedField, initialSortedBy, setPage);

    /* ----------------- Permissions ----------------- */
    const canCreate = useAccess("Modules", "create");
    const canEdit = useAccess("Modules", "edit");
    const canDelete = useAccess("Modules", "delete");
    const canStatus = useAccess("Modules", "status");
    const canView = useAccess("Modules", "view");


    /* ---------------------------------------------------------
       FETCH MODULES  (SERVICE)
    --------------------------------------------------------- */
    const fetchModules = useCallback(async (signal) => {
        setLoading(true);

        try {
            const params = {
                page,
                search: debouncedSearch,
                sortedField,
                sortedBy,
            };

            const response = await moduleService.list(parentId, params, { signal });
            if (signal?.aborted) return;

            if (response?.data?.status) {
                const { data = [], pagination: pag = {} } = response.data;

                setModules(data);
                setPagination({
                    perPage: pag.perPage ?? 10,
                    currentPage: pag.currentPage ?? 1,
                    totalPages: pag.lastPage ?? 1,
                });
            }

        } catch (error) {
            if (error?.name === "CanceledError" || error?.code === "ERR_CANCELED") return;
            toast.error(error.response?.data?.message || "Failed to fetch modules");
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    }, [page, debouncedSearch, sortedField, sortedBy, parentId]);

    useEffect(() => {
        const controller = new AbortController();
        activeFetchRef.current?.abort();
        activeFetchRef.current = controller;
        fetchModules(controller.signal);

        return () => controller.abort();
    }, [fetchModules]);

    /* ----------------- Sync URL With Params ----------------- */
    useEffect(() => {
        if (!hasMountedSyncRef.current) {
            hasMountedSyncRef.current = true;
            return;
        }

        const nextParams = new URLSearchParams();
        nextParams.set("page", String(page));
        if (debouncedSearch) nextParams.set("search", debouncedSearch);
        nextParams.set("sortedField", sortedField);
        nextParams.set("sortedBy", sortedBy);

        const currentQuery =
            typeof window !== "undefined" ? window.location.search.replace(/^\?/, "") : "";

        if (nextParams.toString() !== currentQuery) {
            setSearchParams(nextParams, { replace: true });
        }
    }, [page, debouncedSearch, sortedField, sortedBy, setSearchParams]);


    /* ---------------------------------------------------------
       DELETE MODULE (SERVICE)
    --------------------------------------------------------- */
    const deleteModule = useCallback(
        async (id) => {
            const confirm = await Swal.fire({
                title: "Are you sure?",
                text: "This action cannot be undone!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, delete!",
            });

            if (!confirm.isConfirmed || !isMountedRef.current) return;

            try {
                const response = await moduleService.delete(id);

                if (response?.data?.status && isMountedRef.current) {
                    toast.success("Module deleted");
                    const controller = new AbortController();
                    activeFetchRef.current?.abort();
                    activeFetchRef.current = controller;
                    fetchModules(controller.signal);
                }

            } catch (error) {
                if (isMountedRef.current) {
                    toast.error(error.response?.data?.message || "Failed to delete module");
                }
            }
        },
        [fetchModules]
    );

    /* ---------------------------------------------------------
       TOGGLE STATUS (SERVICE)
    --------------------------------------------------------- */
    const toggleStatus = useCallback(
        async (id, status) => {
            const next = status === "active" ? "inactive" : "active";

            const confirm = await Swal.fire({
                title: "Are you sure?",
                text: `Mark module as ${next}?`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes",
            });

            if (!confirm.isConfirmed || !isMountedRef.current) return;

            try {
                const response = await moduleService.updateStatus(id, next);

                if (response?.data?.status && isMountedRef.current) {
                    toast.success(`Module marked as ${next}`);
                    const controller = new AbortController();
                    activeFetchRef.current?.abort();
                    activeFetchRef.current = controller;
                    fetchModules(controller.signal);
                }

            } catch (error) {
                if (isMountedRef.current) {
                    toast.error(error.message || "Failed to update status");
                }
            }
        },
        [fetchModules]
    );

    /* =========================================================
       RENDER UI
    ========================================================= */
    return (
        <LayoutWrapper>
            {loading ? (
                <SkeletonLayout headerActions>
                    <SkeletonTable rows={10} columnCount={4} />
                </SkeletonLayout>
            ) : (
                <>
                    {/* Page Header */}
                    <Row>
                        <Col>
                            <div className="page-title-box d-flex align-items-center justify-content-between">
                                <h1 className="mb-0">
                                    {parentId ? "Sub Modules" : "Modules"}
                                </h1>

                                <div className="page-title-right">
                                    <ol className="breadcrumb m-0">
                                        <li className="breadcrumb-item">
                                            <Link href="/dashboard">Dashboard</Link>
                                        </li>
                                        <li className="breadcrumb-item active">
                                            {parentId ? "Sub Modules" : "Modules"}
                                        </li>
                                    </ol>
                                </div>
                            </div>
                        </Col>
                    </Row>

                    {/* Search + Add */}
                    <Row>
                        <Col>
                            <Card className="shadow-sm">
                                <Card.Header className="border-0">
                                    <Row className="g-4 align-items-center">
                                        <Col sm={6} md={4} lg={3}>
                                            <div className="search-box">
                                                <Form.Control
                                                    value={search}
                                                    onChange={(e) => {
                                                        setSearch(e.target.value);
                                                        setPage(1);
                                                    }}
                                                    placeholder="Search..."
                                                    aria-label="Search modules"
                                                />
                                                <i className="ri-search-line search-icon" aria-hidden="true" />
                                            </div>
                                        </Col>

                                        <Col sm="auto" className="ms-auto d-flex gap-2">

                                            {canCreate && (
                                                <Link
                                                    href={
                                                        parentId
                                                            ? `/module/create?parentId=${parentId}`
                                                            : "/module/create"
                                                    }
                                                    className="btn btn-soft-success"
                                                >
                                                    <i className="ri-add-line me-1 align-bottom" aria-hidden="true" />
                                                    {parentId ? "Add Sub Module" : "Add Module"}
                                                </Link>
                                            )}

                                            {parentId && (
                                                <Button
                                                    variant="secondary"
                                                    onClick={() => router.push("/module")}
                                                >
                                                    <i className="ri-arrow-go-back-line me-1" aria-hidden="true" />
                                                    Back
                                                </Button>
                                            )}
                                        </Col>
                                    </Row>
                                </Card.Header>

                                {/* Table */}
                                <Card.Body>
                                    <div className="table-responsive table-card">
                                        <Table hover className="align-middle mb-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th style={{ width: "3%" }}>#</th>
                                                    {[
                                                        { label: "Name", field: "name", width: "20%" },
                                                        { label: "Route", field: "url", width: "20%" },
                                                        { label: "Icon", field: "icon", width: "12%" },
                                                        { label: "Sequence", field: "seq_no", width: "10%" },
                                                        { label: "Created", field: "created_at", width: "15%" },
                                                    ].map((col) => (
                                                        <th
                                                            key={col.field}
                                                            className="sort"
                                                            aria-sort={
                                                                sortedField === col.field
                                                                    ? sortedBy === "asc"
                                                                        ? "ascending"
                                                                        : "descending"
                                                                    : "none"
                                                            }
                                                        >
                                                            <button
                                                                type="button"
                                                                className="btn btn-link p-0 text-reset fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                                                                onClick={() => handleSortByColumn(col.field)}
                                                            >
                                                                <span>{col.label}</span>
                                                                {renderSortingIcon(col.field)}
                                                            </button>
                                                        </th>
                                                    ))}

                                                    <th>Status</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {modules.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={8} className="text-center text-muted py-5">
                                                            No modules found.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    modules.map((m, i) => (
                                                        <tr key={m.uuid}>
                                                            <td>
                                                                {pagination.perPage * (pagination.currentPage - 1) +
                                                                    (i + 1)}
                                                            </td>

                                                            <td>{m.name}</td>
                                                            <td>{m.url}</td>
                                                            <td>{m.icon}</td>
                                                            <td>{m.seq_no}</td>
                                                            <td>{m.created_at}</td>

                                                            <td>
                                                                <span
                                                                    className={`text-uppercase badge ${m.status === "active"
                                                                        ? "badge-soft-primary"
                                                                        : "badge-soft-secondary"
                                                                        }`}
                                                                >
                                                                    {m.status}
                                                                </span>
                                                            </td>

                                                            <td>
                                                                <div className="d-flex gap-2">

                                                                    {/* STATUS */}
                                                                    {canStatus && (
                                                                        <OverlayTrigger
                                                                            placement="top"
                                                                            overlay={
                                                                                <Tooltip>
                                                                                    {m.status === "active" ? "Deactivate Module" : "Activate Module"}
                                                                                </Tooltip>
                                                                            }
                                                                        >
                                                                            <Button
                                                                                size="sm"
                                                                                variant={m.status === "active" ? "soft-success" : "soft-secondary"}
                                                                                aria-label={m.status === "active" ? "Deactivate Module" : "Activate Module"}
                                                                                onClick={() => toggleStatus(m.uuid, m.status)}
                                                                            >
                                                                                <i
                                                                                    aria-hidden="true"
                                                                                    className={
                                                                                        m.status === "active"
                                                                                            ? "ri-checkbox-circle-line"
                                                                                            : "ri-close-circle-line"
                                                                                    }
                                                                                />
                                                                            </Button>
                                                                        </OverlayTrigger>
                                                                    )}

                                                                    {/* VIEW */}
                                                                    {canView && (
                                                                        <OverlayTrigger placement="top" overlay={<Tooltip>View Module</Tooltip>}>
                                                                            <Button
                                                                                size="sm"
                                                                                className="btn-soft-info"
                                                                                aria-label="View Module"
                                                                                onClick={() => router.push(`/module/view/${m.uuid}?page=${page}`)}
                                                                            >
                                                                                <i className="ri-eye-fill" aria-hidden="true" />
                                                                            </Button>
                                                                        </OverlayTrigger>
                                                                    )}

                                                                    {/* EDIT */}
                                                                    {canEdit && (
                                                                        <OverlayTrigger placement="top" overlay={<Tooltip>Edit Module</Tooltip>}>
                                                                            <Button
                                                                                size="sm"
                                                                                className="btn-soft-warning"
                                                                                aria-label="Edit Module"
                                                                                onClick={() =>
                                                                                    router.push(
                                                                                        parentId
                                                                                            ? `/module/edit/${m.uuid}?page=${page}&parentId=${parentId}`
                                                                                            : `/module/edit/${m.uuid}?page=${page}`
                                                                                    )
                                                                                }
                                                                            >
                                                                                <i className="ri-pencil-fill" aria-hidden="true" />
                                                                            </Button>
                                                                        </OverlayTrigger>
                                                                    )}

                                                                    {/* DELETE */}
                                                                    {canDelete && (
                                                                        <OverlayTrigger placement="top" overlay={<Tooltip>Delete Module</Tooltip>}>
                                                                            <Button
                                                                                size="sm"
                                                                                className="btn-soft-danger"
                                                                                aria-label="Delete Module"
                                                                                onClick={() => deleteModule(m.uuid)}
                                                                            >
                                                                                <i className="ri-delete-bin-fill" aria-hidden="true" />
                                                                            </Button>
                                                                        </OverlayTrigger>
                                                                    )}

                                                                    {/* SUB-MODULE LIST */}
                                                                    {!parentId && m.is_sub_module === "N" && (
                                                                        <OverlayTrigger placement="top" overlay={<Tooltip>View Sub-Modules</Tooltip>}>
                                                                            <Button
                                                                                size="sm"
                                                                                className="btn-soft-primary"
                                                                                aria-label="View Sub-Modules"
                                                                                onClick={() => router.push(`/module/${m.id}`)}
                                                                            >
                                                                                <i className="ri-file-list-2-line" aria-hidden="true" />
                                                                            </Button>
                                                                        </OverlayTrigger>
                                                                    )}
                                                                </div>
                                                            </td>

                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>

                                        </Table>

                                        {/* Pagination */}
                                        <Pagination
                                            totalPages={pagination.totalPages}
                                            page={page}
                                            handlePageClick={handlePageClick}
                                        />

                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </>
            )}
        </LayoutWrapper>
    );
};

export default ModuleList;
