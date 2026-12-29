"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { isSuperAdmin } from "../../../utils/rbac";

import {
  Row,
  Col,
  Card,
  Form,
  Button,
  Table,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";

import LayoutWrapper from "../components/LayoutWrapper";
import Pagination from "../../../components/Pagination";
import { SkeletonLayout, SkeletonTable } from "../../../components/skeleton";

// Services
import userService from "../../../services/userService";

// Hooks
import usePagination from "../../../hooks/usePagination";
import useQueryParams from "../../../hooks/useQueryParams";
import useSearchTable from "../../../hooks/useSearchTable";
import useSortableTable from "../../../hooks/useSortableTable";
import useAccess from "../../../hooks/useAccess";

const List = () => {
  const { t } = useTranslation();

  const adminAuth = useSelector((state) => state.auth.admin);
  const userRole = adminAuth?.user?.role || "admin";

  const router = useRouter();
  const [searchParams, setSearchParams] = useQueryParams();

  /* ----------------- Local State ----------------- */
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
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

  /* ----------------- URL Default Params ----------------- */
  const initialPage = Number(searchParams.get("page")) || 1;
  const initialSearch = searchParams.get("search") || "";
  const initialSortedField = searchParams.get("sortedField") || "id";
  const initialSortedBy = searchParams.get("sortedBy") || "desc";

  /* ----------------- Custom Hooks ----------------- */
  const { page, setPage, handlePageClick } = usePagination(initialPage);
  const { search, setSearch, debouncedSearch } = useSearchTable(1000, initialSearch);
  const { sortedField, sortedBy, handleSortByColumn, renderSortingIcon } =
    useSortableTable(initialSortedField, initialSortedBy, setPage);

  /* ----------------- Permissions ----------------- */
  const canCreate = useAccess("users", "create");
  const canEdit = useAccess("users", "edit");
  const canDelete = useAccess("users", "delete");
  const canApprove = useAccess("users", "status");
  const canView = useAccess("users", "view");

  /* ---------------------------------------------------------
     FETCH USERS
     --------------------------------------------------------- */
  const fetchUsers = useCallback(async (signal) => {
    setLoading(true);

    try {
      const params = {
        page,
        search: debouncedSearch,
        sortedField,
        sortedBy,
      };

      const response = await userService.list(params, { signal });

      if (signal?.aborted) return;

      if (response?.data?.status) {
        const { data = [], pagination: pag = {} } = response.data;

        setUsers(data);
        setPagination({
          perPage: pag.perPage ?? 10,
          currentPage: pag.currentPage ?? 1,
          totalPages: pag.lastPage ?? 1,
        });
      }
    } catch (error) {
      if (error?.name === "CanceledError" || error?.code === "ERR_CANCELED") return;
      toast.error(
        error.response?.data?.message || t("toast.fetch_failed")
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [page, debouncedSearch, sortedField, sortedBy, t]);

  useEffect(() => {
    const controller = new AbortController();
    activeFetchRef.current?.abort();
    activeFetchRef.current = controller;
    fetchUsers(controller.signal);

    return () => controller.abort();
  }, [fetchUsers]);

  /* ----------------- Sync URL with parameters ----------------- */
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
     DELETE USER
     --------------------------------------------------------- */
  const deleteUser = useCallback(
    async (uuid) => {
      const confirm = await Swal.fire({
        title: t("swal.confirm_title"),
        text: t("swal.delete_text"),
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: t("swal.confirm_delete"),
      });

      if (!confirm.isConfirmed || !isMountedRef.current) return;

      try {
        const response = await userService.delete(uuid);

        if (response?.data?.status && isMountedRef.current) {
          toast.success(
            response?.data?.message || t("toast.user_deleted")
          );
          const controller = new AbortController();
          activeFetchRef.current?.abort();
          activeFetchRef.current = controller;
          fetchUsers(controller.signal);
        }
      } catch (error) {
        if (isMountedRef.current) {
          toast.error(
            error.response?.data?.message || t("toast.delete_failed")
          );
        }
      }
    },
    [fetchUsers, t]
  );

  /* ---------------------------------------------------------
     TOGGLE USER STATUS
     --------------------------------------------------------- */
  const toggleUserStatus = useCallback(
    async (uuid, status) => {
      const next = status === "active" ? "inactive" : "active";

      const confirm = await Swal.fire({
        title: t("swal.confirm_title"),
        text: t("swal.status_text", { status: t(`status.${next}`) }),
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: t("swal.confirm"),
      });

      if (!confirm.isConfirmed || !isMountedRef.current) return;

      try {
        const response = await userService.updateStatus(uuid, next);

        if (response?.data?.status && isMountedRef.current) {
          toast.success(
            t("toast.status_updated", { status: t(`status.${next}`) })
          );
          const controller = new AbortController();
          activeFetchRef.current?.abort();
          activeFetchRef.current = controller;
          fetchUsers(controller.signal);
        }
      } catch (error) {
        if (isMountedRef.current) {
          toast.error(
            error.response?.data?.message || t("toast.status_failed")
          );
        }
      }
    },
    [fetchUsers, t]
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
                <h1 className="mb-0">{t("user.list_title")}</h1>
                <div className="page-title-right">
                  <ol className="breadcrumb m-0">
                    <li className="breadcrumb-item">
                      <Link href="/dashboard">
                        {t("breadcrumb.dashboard")}
                      </Link>
                    </li>
                    <li className="breadcrumb-item active">
                      {t("breadcrumb.users")}
                    </li>
                  </ol>
                </div>
              </div>
            </Col>
          </Row>

          {/* Search + Buttons */}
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
                          placeholder={t("placeholder.search")}
                          aria-label={t("placeholder.search")}
                        />
                        <i className="ri-search-line search-icon" aria-hidden="true" />
                      </div>
                    </Col>

                    <Col sm="auto" className="ms-auto d-flex justify-content-end gap-2">
                      {canCreate && (
                        <Link
                          href="/user/create"
                          className="btn btn-soft-success"
                        >
                          <i className="ri-add-line me-1 align-bottom" aria-hidden="true" />
                          {t("button.add_user")}
                        </Link>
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
                            { label: t("table.name"), field: "name", width: "15%" },
                            { label: t("table.email"), field: "email", width: "20%" },
                            { label: t("table.phone"), field: "phone", width: "12%" },
                            { label: t("table.role"), field: "role", width: "10%" },
                            { label: t("table.created_at"), field: "created_at", width: "15%" },
                          ].map((col) => (
                            <th
                              key={col.field}
                              className="sort"
                              style={{ width: col.width }}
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

                          <th style={{ width: "10%" }}>
                            {t("table.status")}
                          </th>
                          <th style={{ width: "15%" }}>
                            {t("table.action")}
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {users.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="text-center text-muted py-5">
                              <i className="ri-user-line fs-2 mb-2" />
                              <h5>{t("common.no_data")}</h5>
                            </td>
                          </tr>
                        ) : (
                          users.map((u, index) => (
                            <tr key={u.uuid}>
                              <td>
                                {pagination.perPage *
                                  (pagination.currentPage - 1) +
                                  (index + 1)}
                              </td>

                              <td className="fw-medium">{u.name}</td>
                              <td className="text-muted">{u.email}</td>
                              <td className="text-muted">{u.phone}</td>
                              <td className="text-muted text-uppercase">{u.role}</td>
                              <td className="text-muted">{u.created_at}</td>

                              <td>
                                <span
                                  className={`text-uppercase badge ${u.status === "active"
                                    ? "badge-soft-primary"
                                    : "badge-soft-secondary"
                                    }`}
                                >
                                  {t(`status.${u.status}`)}
                                </span>
                              </td>

                              <td>
                                <div className="d-flex gap-2">
                                  {/* STATUS TOGGLE */}
                                  {canApprove && (
                                    <OverlayTrigger
                                      placement="top"
                                      overlay={
                                        <Tooltip>
                                          {u.status === "active"
                                            ? t("tooltip.deactivate")
                                            : t("tooltip.activate")}
                                        </Tooltip>
                                      }
                                    >
                                      <Button
                                        size="sm"
                                        variant={
                                          u.status === "active"
                                            ? "soft-success"
                                            : "soft-secondary"
                                        }
                                        aria-label={
                                          u.status === "active"
                                            ? t("tooltip.deactivate")
                                            : t("tooltip.activate")
                                        }
                                        onClick={() =>
                                          toggleUserStatus(u.uuid, u.status)
                                        }
                                      >
                                        <i
                                          aria-hidden="true"
                                          className={
                                            u.status === "active"
                                              ? "ri-checkbox-circle-line"
                                              : "ri-close-circle-line"
                                          }
                                        />
                                      </Button>
                                    </OverlayTrigger>
                                  )}

                                  {/* VIEW */}
                                  {canView && (
                                    <OverlayTrigger
                                      placement="top"
                                      overlay={
                                        <Tooltip>{t("tooltip.view")}</Tooltip>
                                      }
                                    >
                                      <Button
                                        size="sm"
                                        variant="info"
                                        className="btn-soft-info"
                                        aria-label={t("tooltip.view")}
                                        onClick={() =>
                                          router.push(
                                            `/user/view/${u.uuid}?page=${page}`
                                          )
                                        }
                                      >
                                        <i className="ri-eye-fill" aria-hidden="true" />
                                      </Button>
                                    </OverlayTrigger>
                                  )}

                                  {/* EDIT */}
                                  {canEdit && (
                                    <OverlayTrigger
                                      placement="top"
                                      overlay={
                                        <Tooltip>{t("tooltip.edit")}</Tooltip>
                                      }
                                    >
                                      <Button
                                        size="sm"
                                        variant="warning"
                                        className="btn-soft-warning"
                                        aria-label={t("tooltip.edit")}
                                        onClick={() =>
                                          router.push(
                                            `/user/edit/${u.uuid}?page=${page}`
                                          )
                                        }
                                      >
                                        <i className="ri-pencil-fill" aria-hidden="true" />
                                      </Button>
                                    </OverlayTrigger>
                                  )}

                                  {/* DELETE */}
                                  {canDelete && (
                                    <OverlayTrigger
                                      placement="top"
                                      overlay={
                                        <Tooltip>{t("tooltip.delete")}</Tooltip>
                                      }
                                    >
                                      <Button
                                        size="sm"
                                        variant="danger"
                                        className="btn-soft-danger"
                                        aria-label={t("tooltip.delete")}
                                        onClick={() => deleteUser(u.uuid)}
                                      >
                                        <i className="ri-delete-bin-fill" aria-hidden="true" />
                                      </Button>
                                    </OverlayTrigger>
                                  )}

                                  {/* MODULE PERMISSIONS */}
                                  {isSuperAdmin(userRole) && (
                                      <OverlayTrigger
                                        placement="top"
                                        overlay={
                                          <Tooltip>
                                            {t("tooltip.module_permission")}
                                          </Tooltip>
                                        }
                                      >
                                        <Button
                                          size="sm"
                                          variant="primary"
                                          className="btn-soft-primary"
                                          aria-label={t("tooltip.module_permission")}
                                          onClick={() =>
                                            router.push(
                                              `/module/permission/${u.uuid}?page=${page}`
                                            )
                                          }
                                        >
                                          <i className="ri-settings-2-line" aria-hidden="true" />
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

export default List;
