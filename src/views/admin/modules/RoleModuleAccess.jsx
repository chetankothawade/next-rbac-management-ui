"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { Row, Col, Card, Table, Form } from "react-bootstrap";
import toast from "react-hot-toast";

import LayoutWrapper from "../components/LayoutWrapper";
import permissionService from "../../../services/permissionService";
import { SkeletonTableList } from "../../../components/skeleton";

const RoleModuleAccess = () => {
  const [modules, setModules] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  /* -------------------------------------------------------------------------- */
  /*                              Fetch Matrix                                  */
  /* -------------------------------------------------------------------------- */
  const fetchMatrix = useCallback(async (signal) => {
    try {
      setLoading(true);
      const { data } = await permissionService.getRoleMatrix({ signal });
      if (signal?.aborted) return;
      const payload = data?.data;

      if (data?.status && payload) {
        setRoles(payload.roles || []);
        setModules(payload.modules || []);
      } else {
        setRoles([]);
        setModules([]);
        toast.error(data?.message || "Failed to load permission matrix");
      }
    } catch (error) {
      if (error?.name === "CanceledError" || error?.code === "ERR_CANCELED") return;
      toast.error("Failed to load permission matrix");
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchMatrix(controller.signal);

    return () => controller.abort();
  }, [fetchMatrix]);

  /* -------------------------------------------------------------------------- */
  /*                           Toggle Permission                                 */
  /* -------------------------------------------------------------------------- */
  const togglePermission = async (role, moduleId, enabled) => {
    try {
      await permissionService.toggleRoleModule({
        role,
        module_id: moduleId,
        enabled,
      });

      if (!isMountedRef.current) return;

      // Optimistic update
      setModules((prev) =>
        prev.map((m) =>
          m.id === moduleId
            ? {
              ...m,
              permissions: {
                ...m.permissions,
                [role]: enabled,
              },
            }
            : m
        )
      );
    } catch {
      toast.error("Failed to update permission");
    }
  };

  /* -------------------------------------------------------------------------- */
  /*                                  Render                                    */
  /* -------------------------------------------------------------------------- */
  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="page-title-box d-sm-flex align-items-center justify-content-between">
        <h1 className="mb-0">Role Module Access</h1>
        <div className="page-title-right">
          <ol className="breadcrumb m-0">
            <li className="breadcrumb-item">
              <Link href="/dashboard">Dashboard</Link>
            </li>
            <li className="breadcrumb-item active">Role Module Access</li>
          </ol>
        </div>
      </div>

      <Row>
        <Col>
          <Card className="shadow-sm">
            <Card.Body>
              {loading ? (
                <SkeletonTableList rows={4} columns={roles.length + 1} />
              ) : (
                <Table bordered hover responsive className="text-center">
                  <thead className="table-light">
                    <tr>
                      <th className="text-start">Module</th>
                      {roles.map((role) => (
                        <th key={role}>
                          {role.replace("_", " ").toUpperCase()}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {modules.map((module) => (
                      <tr key={module.id}>
                        <td className="text-start">{module.name}</td>

                        {roles.map((role) => (
                          <td key={role}>
                            <Form.Check
                              disabled={role === "super_admin" || module.name === "Dashboard"}
                              type="checkbox"
                              aria-label={`${module.name} ${role.replace("_", " ")} access`}
                              checked={Boolean(module?.permissions?.[role])}
                              onChange={(e) => togglePermission(role, module.id, e.target.checked)}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </LayoutWrapper>
  );
};

export default RoleModuleAccess;
