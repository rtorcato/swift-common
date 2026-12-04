import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Pills from '@rtorcato/shared-docs/components/Pills'
import type { ReactElement } from 'react'

/**
 * The intro's meta-pill row. Version comes from `customFields` (read at build
 * time in docusaurus.config.ts). swift-common ships through SwiftPM, not npm, so
 * the npm-only pills (downloads, Node range, dependency count) are left out.
 */
export default function SitePills(): ReactElement {
	const { siteConfig } = useDocusaurusContext()
	const { version } = siteConfig.customFields as { version: string }
	return <Pills version={version} license="Apache-2.0" format="SwiftPM" />
}
