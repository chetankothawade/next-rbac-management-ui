"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import LayoutWrapper from "../components/LayoutWrapper";
import { SkeletonLayout, SkeletonDetails } from "../../../components/skeleton";

import { Row, Col, Card, Table, Button } from "react-bootstrap";
import moduleService from "../../../services/moduleService";

const ViewModule = () => {
  const { uuid } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1";
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [module, setModule] = useState(null);

  /** Fetch Module Details */
  const fetchData = useCallback(async (signal) => {
    try {
      setLoading(true);
      const response = await moduleService.get(uuid, { signal });
      if (signal?.aborted) return;

      if (response?.data?.status && response.data.data) {
        setModule(response.data.data);
      } else {
        toast.error(response?.data?.message || "Module not found");
        router.push("/module");
      }
    } catch (error) {
      if (error?.name === "CanceledError" || error?.code === "ERR_CANCELED") return;
      const errorMessage = error.response?.data?.message || error.message || "Something went wrong while fetching module.";
      toast.error(errorMessage);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [uuid, router]);

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);

    return () => controller.abort();
  }, [fetchData]);

  return (
    <LayoutWrapper>
      {/* Skeleton Like User View */}
      {loading ? (
        <SkeletonLayout>
          <SkeletonDetails fields={9} />
        </SkeletonLayout>
      ) : (
        <>
          {/* Page Header */}
          <Row className="mb-3">
            <Col>
              <div className="page-title-box d-flex align-items-center justify-content-between">
                <h1 className="mb-0">View Module</h1>
                <div className="page-title-right">
                  <ol className="breadcrumb m-0">
                    <li className="breadcrumb-item">
                      <Link href="/dashboard">Dashboard</Link>
                    </li>
                    <li className="breadcrumb-item">
                      <Link href={`/module?page=${page}`}>Modules</Link>
                    </li>
                    <li className="breadcrumb-item active">View</li>
                  </ol>
                </div>
              </div>
            </Col>
          </Row>

          {/* Module Details */}
          <Row>
            <Col lg={12}>
             <Card className="shadow-sm">
                <Card.Body>
                  {module ? (
                    <Table bordered responsive className="mb-0">
                      <tbody>
                        <tr>
                          <th style={{ width: "25%" }}>Name</th>
                          <td>{module.name || "N/A"}</td>
                        </tr>

                        {module.parent_id && (
                          <tr>
                            <th>Parent Module</th>
                            <td>{module.parent?.name || "N/A"}</td>
                          </tr>
                        )}

                        <tr>
                          <th>Route</th>
                          <td>{module.url || "N/A"}</td>
                        </tr>

                        {!module.parent_id && (
                          <tr>
                            <th>Icon</th>
                            <td>{module.icon || "N/A"}</td>
                          </tr>
                        )}

                        <tr>
                          <th>Sequence No</th>
                          <td>{module.seq_no || "N/A"}</td>
                        </tr>

                        <tr>
                          <th>Permission</th>
                          <td>{module.is_permission === "Y" ? "Yes" : "No"}</td>
                        </tr>

                        <tr>
                          <th>Status</th>
                          <td>
                            <span
                              className={`badge ${module.status === "active" ? "bg-success" : "bg-danger"
                                }`}
                            >
                              {module.status || "N/A"}
                            </span>
                          </td>
                        </tr>

                        <tr>
                          <th>Created At</th>
                          <td>{module.created_at || "N/A"}</td>
                        </tr>

                        {module.updated_at && (
                          <tr>
                            <th>Updated At</th>
                            <td>{module.updated_at || "N/A"}</td>
                          </tr>
                        )}
                      </tbody>
                    </Table>
                  ) : (
                    <p className="text-center text-muted">No module data found</p>
                  )}
                </Card.Body>
              </Card>

              {/* Back Button */}
              <div className="text-end mt-3 mb-4">
                <Button
                  as={Link}
                  href={
                    module?.parent_id
                      ? `/module/${module.parent_id}`
                      : `/module?page=${page}`
                  }
                  variant="secondary"
                >
                  Back to List
                </Button>
              </div>
            </Col>
          </Row>
        </>
      )}
    </LayoutWrapper>
  );
};

export default ViewModule;
