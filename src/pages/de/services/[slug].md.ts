import type { APIRoute, GetStaticPaths } from 'astro';
import { offerings, offeringMarkdown } from '../../../data/offerings';

export const getStaticPaths: GetStaticPaths = () =>
  offerings.map((offering) => ({ params: { slug: offering.slug }, props: { offering } }));

export const GET: APIRoute = ({ props }) =>
  new Response(offeringMarkdown(props.offering, 'de'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
