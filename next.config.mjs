import createNextIntlPlugin from "next-intl/plugin";

/** @type {import('next').NextConfig} */
const withNextInitial = createNextIntlPlugin();
const nextConfig = {};

export default withNextInitial(nextConfig);
