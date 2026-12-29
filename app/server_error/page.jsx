import Page500 from "@/src/views/common/errors/Page500";

export const metadata = {
  title: "Server Error | NACK",
};

export default function ServerErrorPage() {
  return <Page500 />;
}
