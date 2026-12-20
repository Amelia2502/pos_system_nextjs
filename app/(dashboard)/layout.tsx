export default function DashboardLayout ({ children }: LayoutProps<"/">) {
    return (
        <>
            <main>{children}</main>
        </>
    );
}