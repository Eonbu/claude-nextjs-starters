"use client";

import { ExampleCard } from "@/components/sections/showcase/example-card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const plans = [
  { value: "free", label: "무료" },
  { value: "pro", label: "프로" },
  { value: "team", label: "팀" },
];

const channels = [
  { value: "email", label: "이메일" },
  { value: "sms", label: "문자" },
];

export function FormExamples() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ExampleCard title="Input, Textarea">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="example-nickname">닉네임</FieldLabel>
            <Input id="example-nickname" placeholder="닉네임 입력" />
            <FieldDescription>다른 사용자에게 보이는 이름입니다.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="example-bio">소개</FieldLabel>
            <Textarea id="example-bio" placeholder="간단한 소개" />
          </Field>
        </FieldGroup>
      </ExampleCard>
      <ExampleCard title="Select, Checkbox, RadioGroup, Switch">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="example-plan">요금제</FieldLabel>
            <Select items={plans} defaultValue="free">
              <SelectTrigger id="example-plan" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {plans.map((plan) => (
                  <SelectItem key={plan.value} value={plan.value}>
                    {plan.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="example-remember" defaultChecked />
            <FieldLabel htmlFor="example-remember">로그인 상태 유지</FieldLabel>
          </Field>
          <FieldSet>
            <FieldLegend variant="label">알림 방법</FieldLegend>
            <RadioGroup defaultValue="email">
              {channels.map((channel) => (
                <Field key={channel.value} orientation="horizontal">
                  <RadioGroupItem
                    id={`example-channel-${channel.value}`}
                    value={channel.value}
                  />
                  <FieldLabel htmlFor={`example-channel-${channel.value}`}>
                    {channel.label}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          </FieldSet>
          <Field orientation="horizontal">
            <Switch id="example-marketing" />
            <FieldLabel htmlFor="example-marketing">소식 받기</FieldLabel>
          </Field>
        </FieldGroup>
      </ExampleCard>
    </div>
  );
}
