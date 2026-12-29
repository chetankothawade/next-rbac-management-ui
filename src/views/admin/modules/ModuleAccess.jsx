"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Row, Col, Card, Form, Table, Button } from "react-bootstrap";
import toast from "react-hot-toast";
import Select from 'react-select'

import LayoutWrapper from "../components/LayoutWrapper";
import permissionService from "../../../services/permissionService";
import userService from "../../../services/userService";

import { SkeletonDropdown, SkeletonTableList } from "../../../components/skeleton";


const ModuleAccess = () => {
  const [users, setUsers] = useState([]);
  const [modules, setModules] = useState([]);
  const [userPermissions, setUserPermissions] = useState([]);

  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingModules, setLoadingModules] = useState(false);

  const { uuid } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") || 0;

  const [selectedUser, setSelectedUser] = useState("");
  const modulesAbortRef = useRef(null);

  useEffect(() => {
    return () => {
      modulesAbortRef.current?.abort();
    };
  }, []);

  /* -------------------------------------------------------------------------- */
  /*              Fetch Modules + Permissions For Selected User                 */
  /* -------------------------------------------------------------------------- */
  const fetchModules = useCallback(async (userUuid, externalSignal) => {
    modulesAbortRef.current?.abort();
    const controller = externalSignal ? null : new AbortController();
    if (controller) {
      modulesAbortRef.current = controller;
    }
    const signal = externalSignal || controller.signal;

    try {
      setLoadingModules(true);
      const { data } = await permissionService.getUserPermissions(userUuid, {
        signal,
      });
      if (signal?.aborted) return;

      if (data?.status) {
        setModules(data.data.modules || []);
        setUserPermissions(data.data.userPermissions || []);
      }
    } catch (error) {
      if (error?.name === "CanceledError" || error?.code === "ERR_CANCELED") return;
      toast.error("Failed to load modules");
    } finally {
      if (!signal?.aborted) {
        setLoadingModules(false);
      }
    }
  }, []);

  /* -------------------------------------------------------------------------- */
  /*                               Fetch Users List                             */
  /* -------------------------------------------------------------------------- */
  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        const { data } = await userService.getSelectList({
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;

        if (data?.status) {
          setUsers(data.data || []);

          if (uuid && data.data.some((u) => u.uuid === uuid)) {
            setSelectedUser(uuid);
            fetchModules(uuid, controller.signal);
          }
        }
      } catch (error) {
        if (error?.name === "CanceledError" || error?.code === "ERR_CANCELED") return;
        toast.error("Failed to load users");
      } finally {
        if (!controller.signal.aborted) {
          setLoadingUsers(false);
        }
      }
    };

    fetchUsers();
    return () => controller.abort();
  }, [uuid, fetchModules]);



  const handleUserChange = (value) => {
    const userUuid = value;
    setSelectedUser(userUuid);

    if (!userUuid) {
      modulesAbortRef.current?.abort();
      setModules([]);
      setUserPermissions([]);
      return;
    }

    fetchModules(userUuid);
  };


  const handlePermissionToggle = async (modulePermissionId, isChecked) => {
    if (!selectedUser) {
      toast.error("Please select a user first.");
      return;
    }

    const previousPermissions = userPermissions;
    setUserPermissions((prev) =>
      isChecked
        ? prev.includes(modulePermissionId)
          ? prev
          : [...prev, modulePermissionId]
        : prev.filter((id) => id !== modulePermissionId)
    );

    try {
      const { data } = await permissionService.toggleUserPermission({
        userUuid: selectedUser,
        modulePermissionId,
        isChecked,
      });

      if (data?.status) {
        toast.success("Permission updated!");
      } else {
        setUserPermissions(previousPermissions);
        toast.error("Failed to update permission");
      }
    } catch {
      setUserPermissions(previousPermissions);
      toast.error("Error updating permission");
    }
  };

  const permissionHeaders = useMemo(
    () => (modules.length > 0 ? modules[0].permissions : []),
    [modules]
  );

  const userOptions = useMemo(
    () =>
      users.map((u) => ({
        value: u.uuid,
        label: u.name,
      })),
    [users]
  );
  /* -------------------------------------------------------------------------- */
  /*                                  Render                                    */
  /* -------------------------------------------------------------------------- */
  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="row">
        <div className="col-12">
          <div className="page-title-box d-sm-flex align-items-center justify-content-between">
            <h1 className="mb-0">Module Access Permissions</h1>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">
                  <Link href="/dashboard">Dashboard</Link>
                </li>
                <li className="breadcrumb-item active">Module Access Permissions</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <Row>
        <Col>
          <Card className="shadow-sm">
            <Card.Header>
              <Row>
                <Col sm={6} md={4} lg={3}>
                  {loadingUsers ? (
                    <SkeletonDropdown />
                  ) : (
                    <Select
                      inputId="module-access-user-select"
                      aria-label="Select User"
                      options={[{ value: "", label: "Select User" }, ...userOptions]}
                      value={userOptions.find((opt) => opt.value === selectedUser) || null}
                      onChange={(option) => handleUserChange(option?.value)}
                      placeholder="Select User"
                      className="nack-react-select"
                      classNamePrefix="nack-rs"
                    />
                  )}
                </Col>
              </Row>
            </Card.Header>

            <Card.Body>
              {/* TABLE LOADING SKELETON */}
              {loadingModules ? (
                <SkeletonTableList rows={6} columns={6} />
              ) : !selectedUser ? (
                <div className="text-muted">Please select a user to view permissions.</div>
              ) : (
                <Table bordered hover responsive className="align-middle text-center">
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: "20%" }}>Module</th>
                      {permissionHeaders.map((p, i) => (
                        <th key={i}>
                          {p.action.charAt(0).toUpperCase() + p.action.slice(1)}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {modules.length === 0 ? (
                      <tr>
                        <td colSpan={permissionHeaders.length + 1} className="text-muted py-4">
                          No modules found
                        </td>
                      </tr>
                    ) : (
                      modules.map((mod) => (
                        <tr key={mod.uuid}>
                          <td className="text-start">{mod.displayName}</td>

                          {mod.permissions.map((perm) => {
                            const checked = userPermissions.includes(
                              perm.modulePermissionId
                            );

                            return (
                              <td key={perm.modulePermissionId}>
                                <Form.Check
                                  type="checkbox"
                                  aria-label={`${mod.displayName} ${perm.action} permission`}
                                  checked={checked}
                                  onChange={(e) =>
                                    handlePermissionToggle(
                                      perm.modulePermissionId,
                                      e.target.checked
                                    )
                                  }
                                />
                              </td>
                            );
                          })}
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>

          {page > 0 && (
            <div className="text-end mb-4">
              <Button as={Link} href={`/user?page=${page}`} variant="secondary">
                Back to List
              </Button>
            </div>
          )}
        </Col>
      </Row>
    </LayoutWrapper>
  );
};

export default ModuleAccess;
