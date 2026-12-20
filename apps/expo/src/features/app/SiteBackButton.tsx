import { Pressable } from 'react-native'
import { FeatherIcon } from '~common/ui/Icon'
import Text from '~common/ui/Text'
import { goBackToSite, siteReturnLabel } from './siteEmbed'

// The reader's Back on the CyberJudah site: back to the results (or search) it was opened from.
const SiteBackButton = () => {
  const label = siteReturnLabel()
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label === 'Results' ? 'Back to results' : 'Back to search'}
      onPress={goBackToSite}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 2, paddingHorizontal: 10, height: 32 }}
    >
      <FeatherIcon name="chevron-left" size={22} color="primary" />
      <Text className="text-primary text-[15px] font-semibold">
        {label}
      </Text>
    </Pressable>
  )
}

export default SiteBackButton
